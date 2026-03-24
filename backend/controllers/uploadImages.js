import fs from 'fs'
import path from 'path'

import Resume from '../models/resumeModel.js'
import upload from '../middlewares/uploadMiddleware.js'

export const uploadResumeImages = async (req, res) =>{
    try {
        // CONFIGURE MULTER TO HANDLE IMAGES
        upload.fields({name: "thumbnail"}, {name : "profileImage"})
        (req, res, async (err) =>{

            if(err){
                return res.status(400).message({ message : "File upload failed" , error : err.message})
            }

            const resumeId = req.params.id;
            const resume = await Resume.findOne({_id: resumeId, userId :  req.user._id})

            if(!resume){
                return res.status(404).json({message: "Resume not found or authorized"})
            }

            // USE PROCESS CWD TO LOCATE UPLOADS FOLDER
            const uploadFolders = path.join(process.cwd(), "uploads")
            const basUrl = `${req.protocol}://${req.get("host")}`;

            const newThumbnail = req.files.newThumbnail?.[0];
            const newProfileImage = req.files.profileImage?.[0];

            if(resume){
                if(resume.thumbnailLink){
                    const oldThumbnail = path.join(uploadFolders, path.basename(resume.thumbnailLink));
                    if(fs.existsSync(oldThumbnail))
                        fs.unlinkSync(oldThumbnail)
                }
                resume.thumbnailLink = `${baseUrl}/uploads/${newThumbnail.filename}`;
            }


            if(newProfileImage){
                if(resume.profileInfo.profilePreviewUrl){
                    const oldProfile = path.join(uploadFolders, path.basename(resume.profileInfo.profilePreviewUrl));
                    if(fs.existsSync(oldProfile))
                        fs.unlinkSync(oldProfile)
                }
                resume.profileInfo.profilePreviewUrl = `${baseUrl}/uploads/${newProfileImage.filename}`;
            }

            await resume.save();
            res.status(200).json({
                message : "Image upload successfully",
                thumbnailLink : resume.thumbnailLink,
                profilePreviewUrl : resume.profileInfo.profilePreviewUrl
            })
        })
    } 
    
    catch (err) {
        console.error("Error uploading  image : ", err);
        res.status(500).json({
            message : "Failed to upload images",
            error : err.message
        })
    }
} 